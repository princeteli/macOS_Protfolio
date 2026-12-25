import { WindowControls } from '#components'
import { socials } from '#constants'
import WindowWrapper from '#hoc/WindowWrapper'
import { Mail } from 'lucide-react'
import { notifyEmailSent } from '#components/ToastNotification'

const Contact = () => {
  return (
    <>
      <div id='window-header' data-drag-handle>
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className='p-5 space-y-5 bg-[#1c1e26] text-gray-100'>
        <div className='flex items-center gap-4'>
          <img
            src='/images/myImg.png'
            alt='Prince'
            className='w-16 h-16 rounded-full object-cover ring-2 ring-white/15'
          />
          <div>
            <h3 className='text-white'>Let&apos;s Connect</h3>
            <p className='text-sm text-gray-400'>
              Got an idea? A bug to squash? Or just wanna talk tech? I&apos;m in.
            </p>
          </div>
        </div>

        <a
          href='mailto:princeteli240@gmail.com'
          onClick={() => notifyEmailSent('princeteli240@gmail.com')}
          className='inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300 text-sm font-medium transition'
        >
          <Mail size={16} />
          <span>Send Email — princeteli240@gmail.com</span>
        </a>

        <ul>
          {socials.map(({ id, text, icon, bg, link }) => (
            <li key={id} style={{ background: bg }}>
              <a
                href={link}
                target='_blank'
                rel='noopener noreferrer'
                title={text}
              >
                <img src={icon} alt={text} />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

const ContactWindow = WindowWrapper(Contact, "contact")
export default ContactWindow
