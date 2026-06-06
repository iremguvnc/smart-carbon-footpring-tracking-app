import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { SchedulableTriggerInputTypes } from 'expo-notifications';

const ECO_MESSAGES = [
  '🌱 Take a step today: choose walking for short distances!',
  '♻️ Reduce your carbon footprint by recycling!',
  '💡 Turn off lights you are not using to save energy!',
  '🚲 Cycling is both healthy and environmentally friendly!',
  '🌍 Try a plant-based meal today and do something good for the planet!',
  '🚿 Take your shower shortly, save water!',
  '🛍️ Use cloth bags, avoid plastic!',
  '🌿 Local and seasonal products reduce carbon footprint!',
  '🔌 Unplug chargers to save energy!',
  '🌳 Every tree helps reduce CO₂ in the atmosphere!',
];

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!Device.isDevice) return false;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
};

export const scheduleHourlyNotifications = async (): Promise<void> => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🌿 Environmentally Friendly Tip',
      body: ECO_MESSAGES[Math.floor(Math.random() * ECO_MESSAGES.length)],
      sound: true,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 3600,
      repeats: true,
    },
  });
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});