FROM postgres:16-alpine

# Thiết lập biến môi trường mặc định
ENV POSTGRES_DB=readify \
    POSTGRES_USER=readify \
    POSTGRES_PASSWORD=readify

# Copy file dump và script khởi tạo vào thư mục init của Postgres
COPY init /docker-entrypoint-initdb.d/

# Postgres tự động chạy mọi file .sql, .sql.gz, .sh trong /docker-entrypoint-initdb.d
# khi container được khởi tạo lần đầu (volume trống)