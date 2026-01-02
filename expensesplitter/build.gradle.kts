// Top-level build file where you can add configuration options common to all sub-projects/modules.
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.compose.compiler) apply false
    alias(libs.plugins.google.services) apply false

    // KSP is the modern replacement for Kapt, essential for Room in Kotlin 2.0+
    alias(libs.plugins.ksp) apply false

    // Keep Kapt only if you have other older libraries that specifically require it
    alias(libs.plugins.kapt) apply false
}