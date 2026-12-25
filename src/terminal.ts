import { $, icon, t } from './ui'
import { profile, copy } from './config'
import { works, tech } from './content'
import { cue } from './sound'
const commands = ['help', 'whoami', 'projects', 'github', 'skills', 'theme', 'clear']
export function terminal() {
  const dialog = document.createElement('dialog')
  dialog.setAttribute('aria-label', t(copy.terminal))
  dialog.setAttribute('data-lenis-prevent', '')
  dialog.innerHTML = `<form method="dialog"><span>okxx@local ~</span><button aria-label="${t(copy.close)}">${icon('close')}</button></form><div role="log" id="log"></div><label>› <input aria-label="${t(copy.terminal)}" maxlength="160" autocomplete="off" spellcheck="false"></label>`
  document.body.append(dialog)
  const log = $('#log'),
    input = $<HTMLInputElement>('dialog input')
  const history: string[] = []
  let cursor = 0
  function print(s: string) {
    const line = document.createElement('div')
    line.textContent = s
    log.append(line)
    if (log.childElementCount > 180) log.firstElementChild?.remove()
    log.scrollTop = log.scrollHeight
  }
  function execute(command: string) {
    print('$ ' + command)
    switch (command.toLowerCase()) {
      case 'help':
        print(commands.join('   '))
        break
      case 'whoami':
      case 'about':
        print(profile.name + ' / ' + profile.tagline)
        break
      case 'projects':
        print(works.map((w) => w.name + '  ' + w.url).join('\n'))
        break
      case 'github':
      case 'contact':
        print(profile.github)
        break
      case 'skills':
        print(tech.map((n) => n.name).join(' · '))
        break
      case 'theme':
        print(document.body.classList.toggle('violet') ? 'Violet' : 'Ice')
        break
      case 'clear':
      case 'cls':
        log.replaceChildren()
        break
      default:
        print(t(['Unknown command. Type help.', '未知命令。输入 help 查看命令。']))
    }
  }
  input.onkeydown = (e) => {
    cue('key')
    if (e.key === 'Enter' && !e.isComposing) {
      const cmd = input.value.trim()
      if (cmd) {
        history.push(cmd)
        if (history.length > 60) history.shift()
        cursor = history.length
        execute(cmd)
        input.value = ''
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      cursor = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)))
      input.value = history[cursor] || ''
    }
  }
  function toggle() {
    if (dialog.open) dialog.close()
    else {
      dialog.showModal()
      input.focus()
    }
  }
  $('#terminal').onclick = toggle
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Backquote' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing) {
      e.preventDefault()
      toggle()
    }
  })
  print(t(['OKXX Terminal  /  Type help to begin.', 'OKXX 终端  /  输入 help 查看命令。']))
}
