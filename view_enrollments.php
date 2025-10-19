<?php
$enrollments = [];
if (file_exists('enrollments.json')) {
    $enrollments = json_decode(file_get_contents('enrollments.json'), true) ?? [];
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Enrollments</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f3f4f6; }
        .container { max-width: 800px; margin: 0 auto; }
        h1 { text-align: center; color: #374151; }
        table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background-color: #f9fafb; font-weight: 600; }
        .no-data { text-align: center; padding: 2rem; color: #6b7280; }
        .back-link { display: inline-block; margin-bottom: 1rem; color: #10b981; text-decoration: none; }
        .back-link:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <a href="enrollment.php" class="back-link">← Back to Enrollment Form</a>
        <h1>Course Enrollments</h1>
        
        <?php if (empty($enrollments)): ?>
            <div class="no-data">No enrollments found.</div>
        <?php else: ?>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Experience</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach (array_reverse($enrollments) as $enrollment): ?>
                        <tr>
                            <td><?= htmlspecialchars($enrollment['name']) ?></td>
                            <td><?= htmlspecialchars($enrollment['email']) ?></td>
                            <td><?= htmlspecialchars($enrollment['phone']) ?></td>
                            <td><?= htmlspecialchars($enrollment['course']) ?></td>
                            <td><?= ucfirst(htmlspecialchars($enrollment['experience'])) ?></td>
                            <td><?= htmlspecialchars($enrollment['timestamp']) ?></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </div>
</body>
</html>