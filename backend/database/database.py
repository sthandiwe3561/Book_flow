import sqlite3
from pathlib import Path


DATABASE_PATH = Path(__file__).parent / "book_flow.db"


def get_db_connection():
    connection = sqlite3.connect(DATABASE_PATH)

    return connection

if __name__ == "__main__":
    connection = get_db_connection()

    print("Database connected successfully!")

    connection.close()