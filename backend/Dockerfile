FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /build

# 先拷贝 pom 以复用依赖缓存
COPY settings-docker.xml ./
COPY pom.xml .
RUN mvn -q -B -s settings-docker.xml dependency:go-offline

COPY src src
RUN mvn -q -B -s settings-docker.xml -DskipTests package

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# 非 root 用户运行
RUN addgroup -S app && adduser -S -G app app
COPY --from=build /build/target/*.jar app.jar
USER app

EXPOSE 8080
# 4G 机器内存受限：限制堆与元空间，虚拟线程由 Spring Boot 自动开启
ENTRYPOINT ["java", "-Xms128m", "-Xmx256m", "-XX:MaxMetaspaceSize=128m", "-XX:+UseSerialGC", "-jar", "/app/app.jar"]
