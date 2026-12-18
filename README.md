
# Task Manager

A task management application built using Laravel 12, PHP 8.2,
MySQL, React and Inertia.js.

## Features

- User registration and authentication
- Project CRUD
- Task CRUD
- Task assignments
- Task status and priority management
- Tag management
- Project ownership
- Task authorization using Laravel Policies
- Task filtering and search
- Dashboard statistics
- Pagination
- Form Request validation

## Technologies

- Laravel 12
- PHP 8.2+
- MySQL / MariaDB
- React
- Inertia.js
- Vite
- Tailwind CSS

## Installation

Clone or download the project.

Install backend dependencies:

```bash
composer install
```

Install frontend dependencies:

```bash
npm install
```

Create environment file:

```bash
copy .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Configure your database in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=
```

Run migrations and seed the database:

```bash
php artisan migrate --seed
```

Build frontend:

```bash
npm run build
```

Start Laravel:

```bash
php artisan serve
```

For frontend development:

```bash
npm run dev
```

## Test Account

Email: test@example.com

Password: password

## Database Seed Data

- 3 users
- 5 projects
- 30 tasks
- 6 tags
- Random task-tag relationships

## Authorization

Project owners can manage their own projects and tasks.

Assigned users can view their assigned tasks and change
only their status.

Other users cannot access private projects or tasks.

Authorization is implemented using Laravel Policies.

## Tag Deletion

When a tag is deleted, its relationships in the
tag_task pivot table are detached.

Tasks are not deleted.

## Task Status

- todo
- in_progress
- done

## Task Priority

- low
- medium
- high

## Testing

Run automated tests:

```bash
php artisan test
```
