# Code Restoration Guide

## Missing Files That Need to Be Created:

### 1. src/components/AboutUs.js
- Component with heroRef and scroll-to-top useEffect
- Hero section with "About Us" title and description
- "Who We Are" section with image and content
- Success Ratio section with animated statistics
- Our Features section with 4 feature boxes
- FAQ section with expandable questions
- All responsive styles included

### 2. src/components/ContactUs.js  
- Component with heroRef and scroll-to-top useEffect
- Hero section with "Talk to our Expert Consultant" title
- Contact form with course category and course selection
- "We Are Here" section
- Branches section (Velachery and Chrompet)
- Form submission to /api/register.php
- All responsive styles included

### 3. src/components/CourseDetails.js
- Component with heroRef and scroll-to-top useEffect  
- Hero section with course title, overview, and buttons
- Course Highlights section with 4 stat boxes
- Course Modules section
- Training Benefits section with stats
- Certification section
- Related Courses carousel
- Syllabus form popup
- Requires: src/data/coursesData.js
- All responsive styles and animations included

### 4. src/data/coursesData.js
- Export coursesData object with all course details
- Export courseStats object with placement/salary/market stats
- Course modules, overviews, and durations

### 5. Update src/App.js
- Import all page components and popups
- Add state management for navigation, forms, popups
- Add course selection and enrollment logic
- Conditional rendering based on currentPage state
- Form submission handlers

## Key Features to Include:

1. **Scroll-to-Top on Navigation**: All pages scroll to heroRef on mount
2. **Form Submissions**: Connect to /api/register.php and /api/syllabus-request.php
3. **Success/Error Popups**: Show after form submissions
4. **Course Navigation**: Handle course selection across pages
5. **Responsive Design**: Mobile-first with breakpoints at 768px, 1024px, 1440px

## Images Required:
- contact_us.jpg
- contact_us_person.png
- about_us_main.webp
- who_we_are_image.webp
- OUR_PROGRESS.webp
- computer.jpg
- certificate_temp.png.jpg
- courses_bg.webp
- Frame_76_1.webp
- ORANIUM_LOGO.jpg

Would you like me to create these files one by one with the complete code?
