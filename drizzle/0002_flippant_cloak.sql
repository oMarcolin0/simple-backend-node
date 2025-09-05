ALTER TABLE "courses" RENAME COLUMN "name" TO "title";--> statement-breakpoint
ALTER TABLE "courses" DROP CONSTRAINT "courses_name_unique";--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_title_unique" UNIQUE("title");