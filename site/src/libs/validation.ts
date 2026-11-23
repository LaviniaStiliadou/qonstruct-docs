import { z } from 'zod'

export const zVersionMajorMinor = z.string().regex(/^\d+\.\d+$/)
