import { Prisma } from "../../generated/prisma/client.js";

/** Prisma error codes the services translate into API errors. */
export const PrismaErrorCode = {
  UniqueConstraintFailed: "P2002",
  ForeignKeyConstraintFailed: "P2003",
  RecordNotFound: "P2025",
} as const;

type PrismaErrorCode = (typeof PrismaErrorCode)[keyof typeof PrismaErrorCode];

export function isPrismaError(
  error: unknown,
  code: PrismaErrorCode,
): error is Prisma.PrismaClientKnownRequestError {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === code
  );
}
