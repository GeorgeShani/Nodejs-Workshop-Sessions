import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { createBookController } from "./controllers/book.controller.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";
import { logger } from "./middleware/logger.js";
import { bookRoutes } from "./routes/book.routes.js";
import { createBookService } from "./services/book.service.js";
import type { BookRepository } from "./repositories/book.repository.js";

interface AppOptions {
  books: BookRepository;
  corsOrigin?: string; // the one page allowed to call us from the browser
}

// Wires the layers: repository -> service -> controller -> routes.
// It never calls listen, so tests can use it without opening a port.
export function createApp({ books, corsOrigin }: AppOptions) {
  const app = express();

  app.use(logger);
  app.use(cors({ origin: corsOrigin ?? false }));
  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 100,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: { error: "Too many requestsm try again in a minute" },
    }),
  );

  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok", message: "API is running" });
  });

  const bookController = createBookController(createBookService(books));
  app.use("/api/books", bookRoutes(bookController));

  // Nothing above answered: unknown route
  app.use(notFound);

  app.use(errorHandler); // always lasy

  return app;
}
