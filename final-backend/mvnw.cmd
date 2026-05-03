@ECHO OFF
SETLOCAL
SET MAVEN_PROJECTBASEDIR=%~dp0
IF NOT "%MAVEN_PROJECTBASEDIR%"=="" SET MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%
SET WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar
IF EXIST "%WRAPPER_JAR%" GOTO run
ECHO Maven wrapper jar is missing: %WRAPPER_JAR%
ECHO You can still run the project with an installed Maven:
ECHO   mvn spring-boot:run
EXIT /B 1
:run
java -classpath "%WRAPPER_JAR%" org.apache.maven.wrapper.MavenWrapperMain %*

