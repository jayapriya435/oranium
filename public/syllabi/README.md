# Course Syllabi Directory

This directory contains PDF syllabi for all courses offered by Oranium Tech.

## File Naming Convention

Each course has a corresponding PDF file. The mapping is defined in `api/syllabus-request.php`.

### Example Files:
- `manual-testing-syllabus.pdf` - Manual Testing (Foundations & SDLC)
- `selenium-java-syllabus.pdf` - Selenium Automation with Java
- `java-fullstack-syllabus.pdf` - Java Full Stack (Spring Boot + React)
- `python-fullstack-syllabus.pdf` - Python Full Stack (Django + React)
- `mern-stack-syllabus.pdf` - MERN Stack
- etc.

## Adding New Syllabi

1. Create a PDF file for the course
2. Name it according to the convention (lowercase, hyphens, no spaces)
3. Add the mapping in `api/syllabus-request.php` in the `$courseSyllabusMap` array
4. Place the PDF file in this directory

## Default Syllabus

If a course-specific syllabus is not found, the system will send `default-syllabus.pdf` (if available) or send an email without attachment and notify admin to prepare the syllabus.

## Testing Locally

To test locally, you can create sample PDF files or use placeholder PDFs for each course.
