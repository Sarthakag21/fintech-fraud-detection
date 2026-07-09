# Databricks notebook source
gold_path = "abfss://gold@storagefintechfraud.dfs.core.windows.net/fraud_transactions"

# COMMAND ----------

gold_df = (
    spark.read
    .format("delta")
    .load(gold_path)
)

# COMMAND ----------

(
    gold_df
    .coalesce(1)                     # single CSV file
    .write
    .mode("overwrite")
    .option("header", "true")
    .csv("abfss://dashboard@storagefintechfraud.dfs.core.windows.net/gold_latest")
)

# COMMAND ----------

