
import audio from '../../src/assets/audio/thank-you-2.wav';

class NotificationSound {
  constructor() {
    this.audio = new Audio(audio);
    this.audio.volume = 0.5;
    this.audio.preload = 'auto';
  }

  play() {
    try {
      this.audio.currentTime = 0;
      this.audio.play().catch(error => {
        console.warn('Failed to play notification sound:', error);
      });
    } catch (error) {
      console.warn('Error playing notification sound:', error);
    }
  }
}

const notificationSound = new NotificationSound();
export default notificationSound;