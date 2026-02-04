// Code Runner JavaScript - Handles code execution and AI hints

class CodeRunner {
  constructor() {
    this.currentChallenge = null;
    this.isRunning = false;
    this.init();
  }

  init() {
    // Bind event listeners
    const runCodeBtn = document.getElementById('runCode');
    const aiHintBtn = document.getElementById('aiHintButton');

    if (runCodeBtn) {
      runCodeBtn.addEventListener('click', () => this.runCode());
    }

    if (aiHintBtn) {
      aiHintBtn.addEventListener('click', () => this.showAIHint());
    }
  }

  async runCode() {
    if (this.isRunning) return;

    const code = document.getElementById('codeEditor')?.value;
    const language = document.getElementById('languageSelector')?.value;

    if (!code || !code.trim()) {
      this.showResult('error', 'Please enter some code to run.');
      return;
    }

    this.isRunning = true;
    this.setRunningState(true);

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code,
          language: language
        })
      });

      const result = await response.json();

      if (result.success) {
        this.showResult('success', result.output);
      } else {
        this.showResult('error', result.error || result.output);
      }
    } catch (error) {
      console.error('Execution error:', error);
      this.showResult('error', 'Failed to execute code. Please try again.');
    } finally {
      this.isRunning = false;
      this.setRunningState(false);
    }
  }

  showResult(type, message) {
    const resultContainer = document.querySelector('.test-results') || document.createElement('div');
    resultContainer.className = 'test-results';

    // Clear previous results
    resultContainer.innerHTML = '';

    // Create result element
    const resultDiv = document.createElement('div');
    resultDiv.className = 'execution-result';

    const headerDiv = document.createElement('div');
    headerDiv.className = `result-header ${type}`;

    const icon = type === 'success' ? '✅' : '❌';
    const title = type === 'success' ? 'Success' : 'Error';

    headerDiv.innerHTML = `${icon} ${title}`;

    const outputDiv = document.createElement('div');
    outputDiv.className = 'result-output';

    const pre = document.createElement('pre');
    pre.textContent = message;
    if (type === 'error') {
      pre.className = 'error';
    }

    outputDiv.appendChild(pre);
    resultDiv.appendChild(headerDiv);
    resultDiv.appendChild(outputDiv);

    resultContainer.appendChild(resultDiv);

    // Insert after the run button
    const runBtn = document.getElementById('runCode');
    if (runBtn && runBtn.parentNode) {
      runBtn.parentNode.insertBefore(resultContainer, runBtn.nextSibling);
    }
  }

  setRunningState(running) {
    const runBtn = document.getElementById('runCode');
    const aiHintBtn = document.getElementById('aiHintButton');

    if (runBtn) {
      runBtn.disabled = running;
      runBtn.textContent = running ? 'Running...' : 'Run Code';
    }

    if (aiHintBtn) {
      aiHintBtn.disabled = running;
    }
  }

  async showAIHint() {
    if (this.isRunning) return;

    const challengeTitle = document.getElementById('selectedChallengeTitle')?.textContent;
    if (!challengeTitle) {
      this.showHintModal('No Challenge Selected', 'Please select a challenge first.');
      return;
    }

    this.setRunningState(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Give me a hint for the "${challengeTitle}" coding challenge. Keep it brief and helpful.`,
          history: []
        })
      });

      const result = await response.json();
      const hint = result.reply || 'Sorry, I couldn\'t generate a hint right now.';

      this.showHintModal('AI Hint', hint);
    } catch (error) {
      console.error('AI hint error:', error);
      this.showHintModal('Error', 'Failed to get AI hint. Please try again.');
    } finally {
      this.setRunningState(false);
    }
  }

  showHintModal(title, content) {
    // Remove existing modal
    const existingModal = document.querySelector('.hint-modal');
    if (existingModal) {
      existingModal.remove();
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'hint-modal';

    modal.innerHTML = `
      <div class="hint-content">
        <button class="close-hint">×</button>
        <h3>${title}</h3>
        <p>${content}</p>
      </div>
    `;

    document.body.appendChild(modal);

    // Event listeners
    const closeBtn = modal.querySelector('.close-hint');
    closeBtn.addEventListener('click', () => modal.remove());

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }
}

// Initialize code runner when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CodeRunner();
});
