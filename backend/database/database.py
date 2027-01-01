import sqlite3
from pathlib import Path


DATABASE_PATH = Path(__file__).parent / "book_flow.db"


def get_db_connection():
    connection = sqlite3.connect(DATABASE_PATH)

    return connection

def create_customers_table():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS customers (
            customer_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            estate TEXT NOT NULL,
            plot_no TEXT NOT NULL,
            title TEXT NOT NULL,
            phone_number TEXT,
            email_address TEXT
        )
    """)

    connection.commit()
    connection.close()

def get_all_customers():
    connection = get_db_connection()

    customers = connection.execute("SELECT * FROM customers")

    results = customers.fecthall()

    return results

if __name__ == "__main__":
    create_customers_table()
    print("Customers table created successfully!")