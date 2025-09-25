import React, { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    const canvas = document.getElementById('splash');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // ---- Your animation code goes here ----
    let x = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'red';
      ctx.fillRect(x, canvas.height / 2 - 25, 50, 50); // sample animation
      x += 2;
      if (x > canvas.width) x = -50;
      requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="splash"></canvas>;
};

export default Home;
