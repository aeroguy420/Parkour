(function(){
  const display = document.getElementById('display')
  let current = '0'
  let previous = null
  let operator = null
  let resetNext = false

  function updateDisplay(){
    display.textContent = String(current).slice(0,18)
  }

  function inputDigit(d){
    if(resetNext){ current = d; resetNext = false; updateDisplay(); return }
    if(current === '0') current = d
    else current += d
    updateDisplay()
  }

  function inputDot(){
    if(resetNext){ current = '0.'; resetNext = false; updateDisplay(); return }
    if(!current.includes('.')){ current += '.'; updateDisplay() }
  }

  function clearAll(){ current = '0'; previous = null; operator = null; resetNext = false; updateDisplay() }

  function toggleSign(){ if(current === '0') return; current = String(parseFloat(current) * -1); updateDisplay() }

  function percent(){ current = String(parseFloat(current) / 100); updateDisplay(); }

  function doCalculation(){
    if(operator === null || previous === null) return
    const a = parseFloat(previous)
    const b = parseFloat(current)
    let result = 0
    switch(operator){
      case '+': result = a + b; break
      case '-': result = a - b; break
      case '*': result = a * b; break
      case '/': result = b === 0 ? 'Error' : a / b; break
    }
    current = String(result)
    previous = null
    operator = null
    resetNext = true
    updateDisplay()
  }

  function handleOperator(op){
    if(op === '='){ doCalculation(); return }
    if(previous !== null && !resetNext){ doCalculation(); }
    operator = op
    previous = current
    resetNext = true
  }

  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const d = btn.dataset.digit
      const action = btn.dataset.action
      if(d !== undefined) { inputDigit(d); return }
      if(action === '.') { inputDot(); return }
      if(action === 'clear') { clearAll(); return }
      if(action === 'neg') { toggleSign(); return }
      if(action === 'percent') { percent(); return }
      if(action === '=') { handleOperator('='); return }
      if(['+','-','*','/'].includes(action)) { handleOperator(action); return }
    })
  })

  // keyboard support
  window.addEventListener('keydown', (e)=>{
    if(e.key >= '0' && e.key <= '9') inputDigit(e.key)
    else if(e.key === '.') inputDot()
    else if(e.key === 'Enter' || e.key === '=') handleOperator('=')
    else if(e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') handleOperator(e.key)
    else if(e.key === 'Backspace') { current = current.slice(0,-1) || '0'; updateDisplay() }
    else if(e.key === 'Escape') clearAll()
  })

  updateDisplay()
})()
