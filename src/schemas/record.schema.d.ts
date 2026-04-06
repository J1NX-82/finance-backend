import { z } from 'zod';
export declare const createRecordSchema: z.ZodObject<{
    body: z.ZodObject<{
        amount: z.ZodNumber;
        type: z.ZodEnum<{
            INCOME: "INCOME";
            EXPENSE: "EXPENSE";
        }>;
        category: z.ZodString;
        date: z.ZodString;
        notes: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateRecordSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
    body: z.ZodObject<{
        amount: z.ZodOptional<z.ZodNumber>;
        type: z.ZodOptional<z.ZodEnum<{
            INCOME: "INCOME";
            EXPENSE: "EXPENSE";
        }>>;
        category: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
        notes: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const recordIdSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const queryRecordsSchema: z.ZodObject<{
    query: z.ZodObject<{
        type: z.ZodOptional<z.ZodEnum<{
            INCOME: "INCOME";
            EXPENSE: "EXPENSE";
        }>>;
        category: z.ZodOptional<z.ZodString>;
        startDate: z.ZodOptional<z.ZodString>;
        endDate: z.ZodOptional<z.ZodString>;
        page: z.ZodOptional<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>>;
        limit: z.ZodOptional<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=record.schema.d.ts.map