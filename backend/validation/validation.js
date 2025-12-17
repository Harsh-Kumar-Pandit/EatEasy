const { z, email } = require("zod");

const signupSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    location: z.string().min(3, "Location must be valid")
});

const signinSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

module.exports = {
    signupSchema,
    signinSchema
};