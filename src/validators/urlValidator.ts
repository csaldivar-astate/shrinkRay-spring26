import { z } from 'zod';

const GetUrlParamsSchema = z.object({
  shortCode: z.string().min(1, 'Short code is required'),
});

export { GetUrlParamsSchema };
