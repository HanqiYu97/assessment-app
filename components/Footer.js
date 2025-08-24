export default function Footer({ studentName, studentNumber, projectName }) {
  const date = new Date().toLocaleDateString();
  return (
    <footer className="p-4 border-t text-center text-sm">
      &copy; {date} {studentName} ({studentNumber}) — {projectName}
    </footer>
  );
}
