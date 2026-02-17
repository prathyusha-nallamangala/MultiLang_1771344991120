password = "secret123"  # Hardcoded secret

def execute(cmd):
    eval(cmd)  # Vulnerability

def divide(a, b):
    return a / b  # Possible ZeroDivisionError

unused_var = 5