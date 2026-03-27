export async function exportToPdf(elementId, filename = 'resume') {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  const { default: html2pdf } = await import('html2pdf.js')

  const options = {
    margin: 10,
    filename: `${filename}_${Date.now()}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2,
      useCORS: true,
      logging: false
    },
    jsPDF: { 
      unit: 'mm', 
      format: 'a4', 
      orientation: 'portrait' 
    }
  }

  await html2pdf().set(options).from(element).save()
}

export async function exportToWord(elementId, filename = 'resume') {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx')
  const { saveAs } = await import('file-saver')

  const resume = window.__resumeData
  if (!resume) {
    throw new Error('Resume data not found')
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: resume.personal.name || '未填写姓名',
          heading: HeadingLevel.TITLE,
          spacing: { after: 200 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `手机: ${resume.personal.phone || '-'}  ` }),
            new TextRun({ text: `邮箱: ${resume.personal.email || '-'}  ` }),
            new TextRun({ text: `期望薪资: ${resume.personal.salary || '-'}` })
          ],
          spacing: { after: 200 }
        }),
        new Paragraph({
          text: '个人优势',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 }
        }),
        new Paragraph({
          text: resume.advantage || '未填写',
          spacing: { after: 200 }
        }),
        ...(resume.experience.length > 0 ? [
          new Paragraph({
            text: '工作经历',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 200 }
          }),
          ...resume.experience.map(exp => new Paragraph({
            children: [
              new TextRun({ text: `${exp.company || '-'} | ${exp.position || '-'} | ${exp.startDate || '-'} - ${exp.endDate || '-'}` })
            ],
            spacing: { after: 100 }
          }))
        ] : []),
        ...(resume.education.length > 0 ? [
          new Paragraph({
            text: '学习经历',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 200 }
          }),
          ...resume.education.map(edu => new Paragraph({
            children: [
              new TextRun({ text: `${edu.school || '-'} | ${edu.major || '-'} | ${edu.degree || '-'} | ${edu.startDate || '-'} - ${edu.endDate || '-'}` })
            ],
            spacing: { after: 100 }
          }))
        ] : []),
        ...(resume.skills.length > 0 ? [
          new Paragraph({
            text: '技能特长',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 200 }
          }),
          new Paragraph({
            text: resume.skills.join('、'),
            spacing: { after: 200 }
          })
        ] : []),
        ...(resume.projects.length > 0 ? [
          new Paragraph({
            text: '项目经历',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 200 }
          }),
          ...resume.projects.map(proj => new Paragraph({
            children: [
              new TextRun({ text: `${proj.name || '-'} | ${proj.role || '-'} | ${proj.startDate || '-'} - ${proj.endDate || '-'}` }),
              new TextRun({ text: `\n${proj.description || '-'}` })
            ],
            spacing: { after: 200 }
          }))
        ] : [])
      ]
    }]
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, `${filename}_${Date.now()}.docx`)
}
