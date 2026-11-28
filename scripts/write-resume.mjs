import { writeFileSync } from 'node:fs'

const stream = `BT
/F1 22 Tf
72 700 Td
(HAARISH) Tj
0 -36 Td
/F1 12 Tf
(Full Stack Software Developer) Tj
0 -48 Td
(This is a placeholder resume.) Tj
0 -22 Td
(Replace public/resume.pdf with your own PDF.) Tj
0 -22 Td
(The download button already points at this file.) Tj
ET
`

const chunks = ['%PDF-1.4\n']
const offsets = [0]

function add(body) {
  offsets.push(chunks.join('').length)
  chunks.push(`${offsets.length - 1} 0 obj\n${body}\nendobj\n`)
}

add('<< /Type /Catalog /Pages 2 0 R >>')
add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>')
add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`)
add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')

const start = chunks.join('').length
let xref = 'xref\n0 6\n0000000000 65535 f \n'
for (let index = 1; index <= 5; index += 1) {
  xref += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`
}
chunks.push(xref)
chunks.push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`)
writeFileSync(new URL('../public/resume.pdf', import.meta.url), chunks.join(''))
