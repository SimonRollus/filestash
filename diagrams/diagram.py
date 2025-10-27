# diagram.py
from diagrams import Diagram
from diagrams.programming.framework import Nextjs
from diagrams.azure.compute import FunctionApps
from diagrams.azure.identity import ADB2C

with Diagram("Saas", show=False):
    Nextjs("frontend") >> FunctionApps("backend") >> ADB2C("userbase")