import pymysql

# =========================================================
# MYSQL CONNECTION
# =========================================================

connection = pymysql.connect(
    host="localhost",
    user="root",
    password="root"
)

try:
    with connection.cursor() as cursor:

        cursor.execute(
            "CREATE DATABASE IF NOT EXISTS zenviq"
        )

        print("✅ Zenviq database created successfully.")

finally:
    connection.close()