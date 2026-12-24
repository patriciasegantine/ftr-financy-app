import { Prisma } from "../../generated/prisma/client.js";

/** Prisma error codes the services translate into API errors. */
export const PrismaErrorCode = {
  /** A unique constraint rejected the write. */
  UniqueConstraintFailed: "P2002",
  /** A foreign key constraint rejected the write, e.g. deleting a record still in use. */
  ForeignKeyConstraintFailed: "P2003",
  /** The record to update or delete was not found. */
  RecordNotFound: "P2025",
} as const;

type PrismaErrorCode = (typeof PrismaErrorCode)[keyof typeof PrismaErrorCode];

/** Whether `error` is a Prisma request error with this code. */
export function isPrismaError(
  error: unknown,
  code: PrismaErrorCode,
): error is Prisma.PrismaClientKnownRequestError {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === code
  );
}
