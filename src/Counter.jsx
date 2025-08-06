import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import './Counter.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faRotateRight } from '@fortawesome/free-solid-svg-icons';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const countRef = useRef(null);

  const max = 5;
  const min = 0;

  const playSoundByCount = (value) => {
    const fileName = `${value}.mp3`;
    const audio = new Audio(`/${fileName}`);
    audio.play();
  };

  const playLimitSound = () => {
    const audio = new Audio('/limit.mp3');
    audio.play();
  };

  const animateCount = () => {
    gsap.fromTo(countRef.current, {
      scale: 1.4,
      rotation: 5
    }, {
      scale: 1,
      rotation: 0,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const showMessageAndReset = (msg) => {
    setCount(0);
    setMessage(msg);
    playLimitSound();
    animateCount();
    setTimeout(() => setMessage(''), 2000);
  };

  const handleIncrement = () => {
    if (count + 1 > max) {
      showMessageAndReset('Maksimum 5! Direset ke 0.');
    } else {
      const newCount = count + 1;
      setCount(newCount);
      setMessage('');
      playSoundByCount(newCount);
      animateCount();
    }
  };

  const handleDecrement = () => {
    if (count - 1 < min) {
      showMessageAndReset('Minimum 0! Direset ke 0.');
    } else {
      const newCount = count - 1;
      setCount(newCount);
      setMessage('');
      playSoundByCount(newCount);
      animateCount();
    }
  };

  const handleReset = () => {
    setCount(0);
    setMessage('');
    playSoundByCount(0);
    animateCount();
  };

  return (
    <div className="counter-container">
      <div className="label">Hasil Perhitungan:</div>
      <h1 ref={countRef}>{count}</h1>
      <div className="buttons">
        <button onClick={handleDecrement} title="Kurangi">
          <FontAwesomeIcon icon={faMinus} />
        </button>
        <button className="reset" onClick={handleReset} title="Reset">
          <FontAwesomeIcon icon={faRotateRight} />
        </button>
        <button onClick={handleIncrement} title="Tambah">
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>
      {message && <div className="message">{message}</div>}
    </div>
  );
}
