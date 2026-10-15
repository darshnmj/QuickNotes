# QuickNotes

A notes application built with **React, Django REST Framework, and PostgreSQL**.

## Features

- Create and manage notes
- React frontend built with Vite
- Django REST API backend
- PostgreSQL database

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Python, Django, Django REST Framework
- **Database:** PostgreSQL

## Prerequisites

Install the following before setting up the project:

- Python
- Node.js and npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/quicknotes.git
cd quicknotes
```

### 2. Set up the Python environment

```bash
python -m venv env
```

Activate it on Windows PowerShell:

```powershell
.\env\Scripts\Activate.ps1
```

Install Python dependencies:

```bash
python -m pip install -r requirements.txt
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

### 4. Configure PostgreSQL

Make sure PostgreSQL is running and create a database named `quicknotes_db`.

Create a `.env` file in the project root, next to `manage.py`, using `.env.example` as a template.

Update the values with your own PostgreSQL credentials and a Django secret key.

Required environment variables:

```dotenv
SECRET_KEY=your-own-secret-key
DB_NAME=quicknotes_db
DB_USER=postgres
DB_PASSWORD=your-own-database-password
DB_HOST=127.0.0.1
DB_PORT=5432
```

**Important:** Never commit your real `.env` file or private credentials to GitHub.

### 5. Create database tables

From the project root, run:

```bash
python manage.py migrate
```

Optional: create a Django admin account.

```bash
python manage.py createsuperuser
```

### 6. Build the frontend

```bash
cd frontend
npm run build
cd ..
```

### 7. Start the application

```bash
python manage.py runserver
```

Open the application at:

http://127.0.0.1:8000/

## Project Structure

```text
quicknotes/
├── api/                # Django app and API
├── QuickNotes/         # Django project settings
├── frontend/           # React + Vite frontend
├── manage.py
├── requirements.txt
├── .env.example
└── README.md
```

## Notes

- Create your own `.env` file using `.env.example`.
- `requirements.txt` contains the Python dependencies.
- `package.json` contains the frontend dependencies.
- Django migrations create the database tables; they do not include existing notes or user data.
