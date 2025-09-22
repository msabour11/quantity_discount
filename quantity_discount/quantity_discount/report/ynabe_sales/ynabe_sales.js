// Copyright (c) 2025, Mohamed AbdElSabour and contributors
// For license information, please see license.txt

frappe.query_reports["Ynabe Sales"] = {
  filters: [
    {
      fieldname: "from_date",
      label: __("From Date"),
      fieldtype: "Date",
      default: frappe.datetime.get_today(),
      reqd: 1,
    },
    {
      fieldname: "to_date",
      label: __("To Date"),
      fieldtype: "Date",
      default: frappe.datetime.get_today(),
      reqd: 1,
    },
  ],
  formatter: function (value, row, column, data, default_formatter) {
    value = default_formatter(value, row, column, data);

    // Highlight the total row
    if (data && data.is_total) {
      value = `<span style="font-weight:bold; background-color:#f0f4f7;">${value}</span>`;
    }

    return value;
  },
};
