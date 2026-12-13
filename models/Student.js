const mongoose = require("mongoose");

const genders = ["male", "female", "other"];
const boards = ["cbse", "bihar-board", "other"];
const mediums = ["english", "hindi"];
const subjects = ["mathematics", "science", "social-science", "english", "hindi"];

const studentSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: [true, "Enter the student's full name."],
            trim: true
        },
        fatherName: {
            type: String,
            required: [true, "Enter the father's name."],
            trim: true
        },
        motherName: {
            type: String,
            trim: true,
            default: ""
        },
        dateOfBirth: {
            type: Date,
            required: [true, "Select the student's date of birth."]
        },
        gender: {
            type: String,
            required: [true, "Select a gender."],
            enum: {
                values: genders,
                message: "Select a valid gender."
            }
        },
        class: {
            type: Number,
            enum: {
                values: [10],
                message: "Select a valid class."
            },
            default: 10,
            required: true
        },
        board: {
            type: String,
            required: [true, "Select a board."],
            enum: {
                values: boards,
                message: "Select a valid board."
            }
        },
        schoolName: {
            type: String,
            required: [true, "Enter the school name."],
            trim: true
        },
        medium: {
            type: String,
            enum: {
                values: mediums,
                message: "Select a valid medium."
            }
        },
        subjects: {
            type: [{
                type: String,
                enum: {
                    values: subjects,
                    message: "Select valid subjects."
                }
            }],
            default: [],
            validate: {
                validator: (selectedSubjects) => selectedSubjects.length > 0,
                message: "Select at least one subject."
            }
        },
        studentMobile: {
            type: String,
            required: [true, "Enter the student's mobile number."],
            trim: true,
            match: [/^[0-9]{10}$/, "Enter a valid 10-digit student mobile number."],
            unique: true
        },
        parentMobile: {
            type: String,
            required: [true, "Enter the parent's mobile number."],
            trim: true,
            match: [/^[0-9]{10}$/, "Enter a valid 10-digit parent mobile number."]
        },
        whatsappNumber: {
            type: String,
            trim: true,
            default: "",
            validate: {
                validator: (number) => number === "" || /^[0-9]{10}$/.test(number),
                message: "Enter a valid 10-digit WhatsApp number."
            }
        },
        informationConfirmation: {
            type: Boolean,
            default: false,
            validate: {
                validator: (confirmed) => confirmed === true,
                message: "Confirm that the information provided is correct."
            }
        },
        rulesAgreement: {
            type: Boolean,
            default: false,
            validate: {
                validator: (agreed) => agreed === true,
                message: "Agree to the test series rules and regulations."
            }
        }
    },
    {
        timestamps: {
            createdAt: "registrationDate",
            updatedAt: "updatedAt"
        }
    }
);

module.exports = mongoose.model("Student", studentSchema);
