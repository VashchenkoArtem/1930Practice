import z from "zod";

const schema = z.object({
    name: z.string().trim().max(256).min(1),
    price: z.number().int().positive()
})

const successValidation = schema.safeParse({
    name: "apple",
    price: 100
})

const failedValidation = schema.safeParse({
    name: "apple",
    price: "100"
})

// { success, data } -> Success
// { success, error } -> Failed

console.log(failedValidation.success, failedValidation.error)