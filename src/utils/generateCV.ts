import jsPDF from 'jspdf';

export const generateCV = () => {
    // A4 size: 210 x 297 mm
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
    });

    // 1. Watermark
    doc.setTextColor(240, 240, 240); // very light gray
    doc.setFont("helvetica", "bold");
    doc.setFontSize(60);
    // Rotate text for watermark
    doc.text("Hamed Abdelrahman", 30, 230, { angle: 45 });

    // 2. Header
    doc.setTextColor(30, 30, 30);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text("Hamed Abdelrahman", 20, 30);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.setTextColor(100, 100, 100);
    doc.text("Mobile Application Developer & Flutter Specialist", 20, 40);

    // 3. Contact Info
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text("Email: abdhamed2222@gmail.com", 20, 50);
    doc.text("Phone: +972 59 244 2673", 20, 55);
    doc.text("Location: Gaza City", 20, 60);

    // 4. Summary section
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 68, 190, 68); // horizontal line

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(30, 30, 30);
    doc.text("Summary", 20, 80);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    const summaryText = "I am a mobile application developer specializing in building high-performance cross-platform apps using Flutter and modern technologies. Available for freelance opportunities and full-time positions. Let's build something revolutionary together.";
    const splitSummary = doc.splitTextToSize(summaryText, 170);
    doc.text(splitSummary, 20, 88);

    // 5. Skills
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(30, 30, 30);
    doc.text("Technical Skills", 20, 115);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text("• Frameworks: Flutter, React.js", 20, 125);
    doc.text("• Languages: Dart, JavaScript, TypeScript, Python", 20, 132);
    doc.text("• AI & Prompt Engineering: ChatGPT, AI-assisted app dev & design", 20, 139);
    doc.text("• Backend & Cloud: Firebase, Node.js, REST APIs", 20, 146);
    doc.text("• Tools: Git, GitHub, VS Code, Figma", 20, 153);
    
    // 6. Education
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(30, 30, 30);
    doc.text("Education", 20, 168);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text("• Computer System Engineering", 20, 178);

    // 7. Certifications
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(30, 30, 30);
    doc.text("Certifications", 20, 193);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text("• Google Prompt Engineering Certificate", 20, 203);

    // 8. Projects (Brief)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(30, 30, 30);
    doc.text("Selected Projects", 20, 218);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("FluxStore - Premium Ecommerce App", 20, 228);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const proj1 = "A fully-featured marketplace application with real-time inventory management, AR product viewing, and seamless payment integration. Built using Flutter, Firebase, and Node.js.";
    doc.text(doc.splitTextToSize(proj1, 170), 20, 235);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Shoppe - Modern Fashion Retail", 20, 258);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const proj2 = "Reimagining the digital shopping experience with dynamic UI patterns, personalized recommendations, and instant checkout. Built using Flutter and Provider.";
    doc.text(doc.splitTextToSize(proj2, 170), 20, 265);

    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.text("Downloaded from Portfolio CV", 105, 285, { align: "center" });

    // Save PDF
    doc.save('Hamed_Abdelrahman_CV.pdf');
};
