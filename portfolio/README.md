# 📁 Personal Portfolio Website — Django

A personal portfolio website built with **Django** as part of the ITS 305 Midterm Project.  
It showcases personal information, technical skills, projects, education background, and contact details — all managed dynamically through Django's admin panel.

---

## 🌐 Live Website

> `https://firstname_lastname.pythonanywhere.com`  
> *(Replace with your actual PythonAnywhere URL)*

---

## 📌 What This Project Is About

This is a **single-page portfolio website** that presents a developer's profile in a professional format.  
Content like skills, projects, and education entries can be added or updated anytime through the **Django Admin panel** — no code changes needed.

The site is styled with a **dark red color scheme** inspired by modern AI agency aesthetics, featuring smooth animations and a fully responsive layout.

---

## ⚙️ Technologies Used

| Layer        | Technology             |
|-------------|------------------------|
| Backend      | Python 3.x + Django 4.x |
| Database     | SQLite (default)       |
| Frontend     | HTML5, CSS3, Vanilla JS |
| Fonts        | Google Fonts (Syne, DM Sans) |
| Icons        | Font Awesome 6         |
| Hosting      | PythonAnywhere         |
| Version Control | Git + GitHub        |

---

## 📂 Project Structure

```
portfolio/
├── main/                        # Django app
│   ├── migrations/
│   ├── static/
│   │   ├── css/style.css        # All styles (single file)
│   │   ├── js/script.js         # All JavaScript (single file)
│   │   └── images/              # Profile photo & media
│   ├── templates/
│   │   └── home.html            # Single-page template
│   ├── admin.py
│   ├── apps.py
│   ├── models.py                # Portfolio data models
│   ├── urls.py
│   └── views.py
├── portfolio_villanueva/        # Project config
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
├── db.sqlite3
├── manage.py
├── requirements.txt
└── README.md
```

---

## 🗄️ Django Models

| Model       | Fields                                             |
|-------------|---------------------------------------------------|
| `Profile`   | name, tagline, photo, background, career_goals    |
| `Skill`     | name, icon (Font Awesome), level (%), order       |
| `Project`   | title, description, tools_used, github_link, order|
| `Education` | school, degree, year_attended, order              |
| `Contact`   | email, github, linkedin                            |

---

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/htmlmaster091525/portfolio_villanueva.git
cd portfolio_villanueva
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
source venv/bin/activate        # Linux/Mac
venv\Scripts\activate           # Windows
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Apply Migrations

```bash
python manage.py migrate
```

### 5. Create a Superuser (for Admin Panel)

```bash
python manage.py createsuperuser
```

### 6. Run the Development Server

```bash
python manage.py runserver
```

Visit `http://127.0.0.1:8000` in your browser.  
Admin panel: `http://127.0.0.1:8000/admin`

---

## ☁️ Deploying to PythonAnywhere

1. Upload or clone the project to PythonAnywhere
2. Set up a virtual environment and install requirements
3. Configure the **WSGI file** to point to `portfolio_villanueva.wsgi`
4. Set **static files** mapping: `/static/` → `/home/username/portfolio/staticfiles/`
5. Run `python manage.py collectstatic`
6. Reload the web app

---

## 📸 Website Sections

- **Home** — Name, tagline, profile photo, navigation
- **About** — Personal background and career goals
- **Skills** — Visual skill cards with progress bars
- **Projects** — Minimum 3 projects with tools and GitHub links
- **Education** — Timeline of academic history
- **Contact** — Email, GitHub, LinkedIn + contact form

---

## 👤 Author

**[Your Full Name]**  
ITS 305 — Section A  
PythonAnywhere: `https://firstname_lastname.pythonanywhere.com`  
GitHub: `https://github.com/yourusername`
