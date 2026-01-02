// MyFirebaseService.kt - UPDATED
package com.example.fieldservicetech.notification

import com.example.fieldservicetech.R
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class MyFirebaseService : FirebaseMessagingService() {

    override fun onMessageReceived(message: RemoteMessage) {
        val title = message.notification?.title ?: "New Task Assigned"
        val body = message.notification?.body ?: "Open app to view details"

        // 🔥 ENHANCED: Parse task data from FCM data payload
        val taskId = message.data["taskId"] ?: ""
        val taskLat = message.data["latitude"]?.toDoubleOrNull() ?: 33.6844
        val taskLng = message.data["longitude"]?.toDoubleOrNull() ?: 73.0479

        TaskNotificationManager(this).sendTaskNotification(
            title, body, taskId, taskLat, taskLng
        )
    }

    override fun onNewToken(token: String) {
        super.onNewToken(token)
        // Send to your server: "Technician ready for tasks"
    }
}
