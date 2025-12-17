<?php
// Test script to verify syllabus PDFs and course mapping
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html>
<head>
    <title>Syllabus PDF Checker</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #003d82; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #003d82; color: white; }
        .found { color: green; font-weight: bold; }
        .missing { color: red; font-weight: bold; }
        .stats { display: flex; gap: 20px; margin: 20px 0; }
        .stat-box { padding: 20px; background: #f0f8ff; border-radius: 8px; flex: 1; text-align: center; }
        .stat-number { font-size: 32px; font-weight: bold; color: #003d82; }
        .stat-label { color: #666; margin-top: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>📚 Syllabus PDF Checker</h1>
        <p>This page shows which course PDFs are found in the <code>public/syllabi/</code> folder.</p>

<?php
// Include the course mapping from syllabus-request.php
$courseSyllabusMap = [
    // Trending Courses
    'Artificial Intelligence & Gen-AI' => 'artificial-intelligence-gen-ai-syllabus.pdf',
    'Prompt Engineering' => 'prompt-engineering-syllabus.pdf',
    'Cloud Computing' => 'cloud-computing-syllabus.pdf',
    'DevOps & SRE' => 'devops-sre-syllabus.pdf',
    'Software Testing' => 'software-testing-syllabus.pdf',
    'Data Analytics' => 'data-analytics-syllabus.pdf',
    'Data Engineering' => 'data-engineering-syllabus.pdf',
    'Full-Stack Development' => 'full-stack-development-syllabus.pdf',
    'Power Platform / Low-Code Automation' => 'power-platform-syllabus.pdf',
    'Data Science' => 'data-science-syllabus.pdf',
    'UI/UX Design' => 'ui-ux-design-syllabus.pdf',
    
    // AI & ML Training
    'Data Science with Gen-AI Training' => 'data-science-gen-ai-training-syllabus.pdf',
    'Generative AI Training' => 'generative-ai-training-syllabus.pdf',
    'Prompt Engineering Training' => 'prompt-engineering-training-syllabus.pdf',
    'Agentic AI Training' => 'agentic-ai-training-syllabus.pdf',
    'Machine Learning Training' => 'machine-learning-training-syllabus.pdf',
    'Microsoft Copilot Training' => 'microsoft-copilot-training-syllabus.pdf',
    'AI in Project Management Training' => 'ai-project-management-training-syllabus.pdf',
    'AI in Excel Training' => 'ai-excel-training-syllabus.pdf',
    'AI Business Analyst Training' => 'ai-business-analyst-training-syllabus.pdf',
    'AI Chatbot Development Training' => 'ai-chatbot-training-syllabus.pdf',
    
    // Testing & QA Training
    'Selenium Automation Training (Java/Python/C#)' => 'selenium-automation-training-syllabus.pdf',
    'Cypress Automation Training (JavaScript)' => 'cypress-automation-training-syllabus.pdf',
    'Playwright Automation Training (TypeScript)' => 'playwright-automation-training-syllabus.pdf',
    'API Testing Training (Postman + RestAssured)' => 'api-testing-training-syllabus.pdf',
    'Performance Testing Training (JMeter)' => 'performance-testing-training-syllabus.pdf',
    'Mobile Automation Training (Appium)' => 'mobile-automation-training-syllabus.pdf',
    'ISTQB Certification Training' => 'istqb-certification-training-syllabus.pdf',
    'SQL for Testers' => 'sql-for-testers-syllabus.pdf',
    'API Security Testing' => 'api-security-testing-syllabus.pdf',
    'Automation Framework Design Training' => 'automation-framework-design-syllabus.pdf',
    
    // Cloud Training
    'AWS Training' => 'aws-training-syllabus.pdf',
    'Azure Training' => 'azure-training-syllabus.pdf',
    'GCP Training' => 'gcp-training-syllabus.pdf',
    'Cloud Certification Training' => 'cloud-certification-training-syllabus.pdf',
    
    // DevOps Training
    'DevOps Training' => 'devops-training-syllabus.pdf',
    'Linux Training' => 'linux-training-syllabus.pdf',
    'Git & GitHub Training' => 'git-github-training-syllabus.pdf',
    'CI/CD Jenkins Training' => 'cicd-jenkins-training-syllabus.pdf',
    'Docker Training' => 'docker-training-syllabus.pdf',
    'Kubernetes Training' => 'kubernetes-training-syllabus.pdf',
    'Terraform Training' => 'terraform-training-syllabus.pdf',
    'Ansible Training' => 'ansible-training-syllabus.pdf',
    'DevSecOps Training' => 'devsecops-training-syllabus.pdf',
    'Monitoring & Observability Training' => 'monitoring-observability-training-syllabus.pdf',
    
    // Full-Stack Training
    'React Training' => 'react-training-syllabus.pdf',
    'MERN Full-Stack Training' => 'mern-fullstack-training-syllabus.pdf',
    'Java Full-Stack Training' => 'java-fullstack-training-syllabus.pdf',
    'Python Full-Stack Training' => 'python-fullstack-training-syllabus.pdf',
    'DOT NET Full-Stack Training' => 'dotnet-fullstack-training-syllabus.pdf',
    
    // Programming Languages
    'Java Programming' => 'java-programming-syllabus.pdf',
    'Python Programming' => 'python-programming-syllabus.pdf',
    'JavaScript Programming' => 'javascript-programming-syllabus.pdf',
    'C Programming' => 'c-programming-syllabus.pdf',
    'C++ Programming' => 'cpp-programming-syllabus.pdf',
    'Advanced Python Training' => 'advanced-python-training-syllabus.pdf',
    'Python with Django Training' => 'python-django-training-syllabus.pdf',
    'Python with Flask Training' => 'python-flask-training-syllabus.pdf',
    
    // Data Engineering Training
    'Data Engineering Training' => 'data-engineering-training-syllabus.pdf',
    'Big Data Training' => 'big-data-training-syllabus.pdf',
    'Cloud Data Engineering Training' => 'cloud-data-engineering-training-syllabus.pdf',
    
    // Power Platform
    'Power Apps Training' => 'power-apps-training-syllabus.pdf',
    'Power Automate Training' => 'power-automate-training-syllabus.pdf',
    'Power BI Training' => 'power-bi-training-syllabus.pdf',
    
    // Mobile Development
    'React Native Training' => 'react-native-training-syllabus.pdf',
    'Flutter Training' => 'flutter-training-syllabus.pdf',
    'Android App Development (Basics)' => 'android-app-development-syllabus.pdf',
    
    // UI/UX Design
    'UI/UX Design Training' => 'ui-ux-design-training-syllabus.pdf',
    'Figma Design Training' => 'figma-design-training-syllabus.pdf'
];

$syllabusDir = __DIR__ . '/../syllabi/';
$totalCourses = count($courseSyllabusMap);
$foundCount = 0;
$missingCount = 0;

$results = [];
foreach ($courseSyllabusMap as $courseName => $pdfFile) {
    $pdfPath = $syllabusDir . $pdfFile;
    $exists = file_exists($pdfPath);
    
    if ($exists) {
        $foundCount++;
        $fileSize = filesize($pdfPath);
        $fileSizeKB = round($fileSize / 1024, 2);
    } else {
        $missingCount++;
        $fileSizeKB = 0;
    }
    
    $results[] = [
        'course' => $courseName,
        'file' => $pdfFile,
        'exists' => $exists,
        'size' => $fileSizeKB
    ];
}
?>

        <div class="stats">
            <div class="stat-box">
                <div class="stat-number"><?php echo $totalCourses; ?></div>
                <div class="stat-label">Total Courses</div>
            </div>
            <div class="stat-box" style="background: #e8f5e9;">
                <div class="stat-number" style="color: green;"><?php echo $foundCount; ?></div>
                <div class="stat-label">PDFs Found ✓</div>
            </div>
            <div class="stat-box" style="background: #ffebee;">
                <div class="stat-number" style="color: red;"><?php echo $missingCount; ?></div>
                <div class="stat-label">PDFs Missing ✗</div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Course Name</th>
                    <th>PDF Filename</th>
                    <th>Status</th>
                    <th>Size (KB)</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($results as $index => $result): ?>
                <tr>
                    <td><?php echo $index + 1; ?></td>
                    <td><?php echo htmlspecialchars($result['course']); ?></td>
                    <td><code><?php echo htmlspecialchars($result['file']); ?></code></td>
                    <td class="<?php echo $result['exists'] ? 'found' : 'missing'; ?>">
                        <?php echo $result['exists'] ? '✓ Found' : '✗ Missing'; ?>
                    </td>
                    <td><?php echo $result['exists'] ? $result['size'] . ' KB' : '-'; ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>

        <div style="margin-top: 30px; padding: 20px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #ffc107;">
            <strong>📁 PDF Location:</strong> <code><?php echo realpath($syllabusDir); ?></code><br>
            <strong>💡 Tip:</strong> Place your PDF files in the <code>public/syllabi/</code> folder with the exact filenames shown above.
        </div>
    </div>
</body>
</html>
