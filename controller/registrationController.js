const Student = require("../models/Student");

function getValidationErrors(error) {
    return Object.values(error.errors).reduce((errors, validationError) => {
        const field = validationError.path.split(".")[0];
        errors[field] = validationError.message;
        return errors;
    }, {});
}

exports.submitRegistration = async (req, res) => {
    const body = req.body || {};
    const selectedSubjects = body.subjects;
    const student = new Student({
        studentName: body.studentName,
        fatherName: body.fatherName,
        motherName: body.motherName,
        dateOfBirth: body.dateOfBirth,
        gender: body.gender,
        class: body.class,
        board: body.board,
        schoolName: body.schoolName,
        medium: body.medium || undefined,
        subjects: Array.isArray(selectedSubjects)
            ? selectedSubjects
            : selectedSubjects
                ? [selectedSubjects]
                : [],
        studentMobile: body.studentMobile,
        parentMobile: body.parentMobile,
        whatsappNumber: body.whatsappNumber,
        informationConfirmation: body.informationConfirmation === "confirmed",
        rulesAgreement: body.rulesAgreement === "agreed"
    });

    try {
        await student.save();
        return res.status(201).json({
            message: "Your registration has been submitted successfully."
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(422).json({
                errors: getValidationErrors(error),
                message: "Please correct the highlighted fields."
            });
        }

        if (error.code === 11000 && (error.keyPattern?.studentMobile || error.keyValue?.studentMobile)) {
            return res.status(409).json({
                errors: {
                    studentMobile: "This student mobile number is already registered."
                },
                message: "A student is already registered with this mobile number."
            });
        }

        console.error("Student registration failed:", error);
        return res.status(500).json({
            message: "Unable to submit the registration right now. Please try again."
        });
    }
};
