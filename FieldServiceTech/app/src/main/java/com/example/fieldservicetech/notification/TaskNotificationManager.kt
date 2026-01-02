// TaskNotificationManager.kt - PRODUCTION READY
package com.example.fieldservicetech.notification

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import com.example.fieldservicetech.R
import com.example.fieldservicetech.location.MapsActivity
import com.example.fieldservicetech.model.Task

class TaskNotificationManager(private val context: Context) {

    private val CHANNEL_ID = "task_alerts"

    init {
        createNotificationChannel()
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Task Notifications",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "New maintenance tasks assigned"
                setShowBadge(true)
                enableVibration(true)
            }
            val manager = context.getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(channel)
        }
    }

    fun sendTaskNotification(
        title: String,
        message: String,
        taskId: String = "",
        taskLat: Double = 33.6844,
        taskLng: Double = 73.0479
    ) {
        // 🔥 TAP NOTIFICATION → OPEN MAPS DIRECTLY TO TASK
        val intent = Intent(context, MapsActivity::class.java).apply {
            putExtra("task_lat", taskLat)
            putExtra("task_lng", taskLng)
            putExtra("task_id", taskId)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }

        val pendingIntent = PendingIntent.getActivity(
            context, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val builder = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_task)  // Add custom icon to drawable
            .setContentTitle("🛠️ $title")
            .setContentText(message)
            .setStyle(NotificationCompat.BigTextStyle().bigText(message))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .addAction(R.drawable.ic_map, "MAP", pendingIntent)  // Action button
            .setDefaults(NotificationCompat.DEFAULT_ALL)

        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        manager.notify(taskId.hashCode(), builder.build())
    }
}
