import * as Notifications from 'expo-notifications';
import { Button, View } from 'react-native';
import React, { useEffect } from 'react';

// Đặt cách hiển thị notification khi app đang foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function Home() {
  useEffect(() => {
    // Xin quyền gửi thông báo
    Notifications.requestPermissionsAsync();
  }, []);

  const handleLocalNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏰ Nhắc nhở",
        body: "Đừng quên pha một ấm trà nhé!",
        data: { customData: 'something' },
      },
      trigger: { seconds: 3 }, // sau 3s sẽ hiển thị
    });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Gửi thông báo" onPress={handleLocalNotification} />
    </View>
  );
}