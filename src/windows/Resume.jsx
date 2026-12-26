import { WindowControls } from '#components'
import WindowWrapper from '#hoc/WindowWrapper'
import { Download } from 'lucide-react'
import { Document, Page, pdfjs } from 'react-pdf'

import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"


pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();




const Resume = () => {
  return (
    <>
      <div id='window-header' data-drag-handle>
        <WindowControls target='resume' />
        <h2>Resume.pdf</h2>

        <a
          href="files/My_Resume.pdf"
          download
          className='cursor-pointer'
          title='Download Prince Resume'
        >
          <Download className='icon' />
        </a>
      </div>

      <Document
        file="files/My_Resume.pdf"
        externalLinkTarget="_blank"
        externalLinkRel="noopener noreferrer"
      >
        <Page pageNumber={1}
          renderAnnotationLayer
          renderTextLayer />
      </Document>
    </>
  )
}

const ResumeWindow = WindowWrapper(Resume, 'resume')

export default ResumeWindow
