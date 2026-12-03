CREATE TABLE `student_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`preferred_name` text NOT NULL,
	`current_level` text NOT NULL,
	`school_name` text,
	`school_location` text,
	`intended_major` text,
	`intended_institution` text,
	`target_score` integer NOT NULL,
	`target_year` integer NOT NULL,
	`exams` text NOT NULL,
	`subjects` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `student_profiles_user_id_unique` ON `student_profiles` (`user_id`);