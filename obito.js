 const eyeBtn = document.getElementById('eyeBtn');
    const modalBack = document.getElementById('modalBack');
    const cancelBtn = document.getElementById('cancelBtn');
    const loginBtn = document.getElementById('loginBtn');

    eyeBtn.addEventListener('click', ()=> {
      modalBack.style.display = 'flex';
    });
    cancelBtn.addEventListener('click', ()=> {
      modalBack.style.display = 'none';
    });

    // Example: fake login handler
    loginBtn.addEventListener('click', ()=> {
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value;
      if(!user || !pass) {
        alert('Username and password dako.');
        return;
      }
      // এখানে তুমি AJAX/fetch দিয়ে নিজের API কল করতে পারো।
      // Example (পিসিএস/ফ্রন্ট-এন্ড) — বাস্তবে HTTPS POST করবে এবং token/session পাবে:
      /*
      fetch('/api/login', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({username:user, password:pass})
      }).then(r=>r.json()).then(data=>{
         if(data.success) { window.location.href = '/main.html'; }
         else alert('Login failed');
      });
      */
      // এখন শুধু ডেমো:
      alert('Demo: logged in as ' + user);
      modalBack.style.display = 'none';
    });

    // ক্লিক করে মনিটর করে যদি ব্যাকগ্রাউন্ডে ক্লিক হয় modal বন্ধ হবে
    modalBack.addEventListener('click', (e)=>{
      if(e.target === modalBack) modalBack.style.display = 'none';
    });