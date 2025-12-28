import React, { useState, useEffect } from 'react';
import "./App.css"; // تأكد أنك تستدعي ملف الـ CSS هنا
import youtubeBg from './youtup.jpg';

export default function App() {
  const [currentBackground, setCurrentBackground] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isHacked, setIsHacked] = useState(false);
  
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentBackground(youtubeBg);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleMainClick = () => {
    if (!isHacked && currentBackground) {
      setShowModal(true);
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (passwordInput.length < 4) {
      alert("الرجاء إدخال كلمة مرور أطول (لأغراض المقلب)");
      return;
    }
    setShowModal(false);
    setIsHacked(true);
  }

  return (
    <div 
      className="app-container"
      onClick={handleMainClick}
      style={{
        // هذه الخصائص بقيت هنا لأنها تعتمد على متغيرات (State)
        backgroundColor: currentBackground ? 'black' : '#212121', 
        backgroundImage: currentBackground ? `url(${currentBackground})` : 'none',
      }}
    >
      
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">تسجيل الدخول</h2>
            <p className="modal-subtitle">لمتابعة الانتقال إلى YouTube</p>
            
            <form onSubmit={handleFormSubmit}>
              <input 
                className="modal-input"
                type="email" 
                placeholder="البريد الإلكتروني أو الهاتف" 
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
              />
              <input 
                className="modal-input"
                type="password" 
                placeholder="أدخل كلمة المرور" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
              />
              <button className="modal-button" type="submit">التالي</button>
            </form>

          </div>
        </div>
      )}

      {isHacked && (
        <div className="hacked-message">
          <h1>⚠️ هكرتك يابن الحبايب ⚠️</h1>
          <p style={{fontSize: '1.2rem', marginTop: '20px'}}>
           عشان مرة ثانية ماتتحدى ولد محمد حسن
          </p>
          <div className="password-box">
            <p>بداية كلمة مرورك </p>
            <h3 className="password-text">
              {passwordInput.substring(0, 4)}****
            </h3>
          </div>
           <p className="disclaimer">لاحظ اسم الرابط خصوصا نهايته + لو رجعت لصفحة اليوتيوب مايسمحلك تسوي اي شي الا لو سجلت دخولك </p>
        </div>
      )}

    </div>
  )
}