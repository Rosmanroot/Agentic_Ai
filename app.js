document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const canvas = document.getElementById('canvas-container');
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = statusIndicator.querySelector('.status-text');

    input.focus();
    document.querySelector('.terminal-panel').addEventListener('click', () => {
        input.focus();
    });

    input.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const command = this.value.trim();
            if (command) {
                handleCommand(command);
            }
            this.value = '';
        }
    });

    function appendMessage(text, className = 'user-msg') {
        const div = document.createElement('div');
        div.className = `line ${className}`;
        div.textContent = text;
        output.appendChild(div);
        output.scrollTop = output.scrollHeight;
        return div;
    }

    async function handleCommand(cmd) {
        appendMessage(cmd, 'user-msg');

        statusIndicator.classList.add('active');
        statusText.textContent = 'Generating...';
        
        const procMsg = appendMessage('Analyzing prompt...', 'processing-msg');
        canvas.innerHTML = `
            <div class="empty-state">
                <div class="orb" style="animation-duration: 2s;"></div>
                <p>Generating Interface...</p>
            </div>
        `;

        await new Promise(resolve => setTimeout(resolve, 800));
        procMsg.textContent = 'Building components...';
        await new Promise(resolve => setTimeout(resolve, 800));
        procMsg.textContent = 'Applying styles...';
        await new Promise(resolve => setTimeout(resolve, 600));

        let templateId = 'tpl-unknown';
        const lowerCmd = cmd.toLowerCase();

        if (lowerCmd.includes('login') || lowerCmd.includes('sign in')) {
            templateId = 'tpl-login';
        } else if (lowerCmd.includes('register') || lowerCmd.includes('sign up')) {
            templateId = 'tpl-register';
        } else if (lowerCmd.includes('dashboard') || lowerCmd.includes('stats') || lowerCmd.includes('admin')) {
            templateId = 'tpl-dashboard';
        } else if (lowerCmd.includes('profile') || lowerCmd.includes('user card') || lowerCmd.includes('card')) {
            templateId = 'tpl-profile';
        }

        renderTemplate(templateId);

        appendMessage('UI Generated Successfully.', 'success-msg');
        statusIndicator.classList.remove('active');
        statusText.textContent = 'Idle';
    }

    function renderTemplate(id) {
        const template = document.getElementById(id);
        if (template) {
            canvas.innerHTML = '';
            const clone = template.content.cloneNode(true);
            canvas.appendChild(clone);
        }
    }
});
