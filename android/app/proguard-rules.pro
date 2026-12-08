# La bibliothèque TWA active/désactive des composants par leur nom de classe :
# il ne faut pas que R8 les renomme (sinon plantage « Component class ... does not exist »).
-keep class com.google.androidbrowserhelper.** { *; }
-keep class androidx.browser.** { *; }
-keep class io.github.abdelilahlachhab3.mediaplayer.** { *; }
