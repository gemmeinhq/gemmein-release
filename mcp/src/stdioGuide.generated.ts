// GENERATED. Do not edit.
// The local server's one tool, the facade's own `guide`, and what its call needs.

/** The facade's own `guide` definition, word for word (connectorTools.ts facadeTool). */
export const GUIDE_TOOL = {
  "name": "guide",
  "title": "Read the guide",
  "description": "What Gemmein is, how an app is built (payments included: g.payments.products / g.subscriptions.plans to list what the app sells, never a collection), every category/action, the eight rules, error kinds, the SDK reference and what changed. Changes nothing.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "format": {
        "type": "integer"
      },
      "topic": {
        "type": "string",
        "description": "a topic: leave out for the list"
      },
      "name": {
        "type": "string",
        "description": "one part of the topic, a rule, an error code or an SDK module"
      },
      "all": {
        "type": "boolean",
        "description": "true: each part in one line"
      },
      "since": {
        "type": "string",
        "description": "a version"
      },
      "query": {
        "type": "string",
        "description": "free text"
      },
      "goal": {
        "type": "string",
        "description": "what you want done, in your own words: the guide's sections that answer it"
      }
    },
    "additionalProperties": false
  },
  "annotations": {
    "title": "Read the guide",
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": true
  }
};

/** The format every answer carries; a call without one is read as it. */
export const TOOL_FORMAT = 1;
/** The formats this server answers. */
export const TOOL_FORMATS: readonly number[] = [1];

/** Each code the guide's call can answer: its kind, and its own `do` when it has one. */
export const ERROR_KINDS: Readonly<Record<string, { readonly kind: string; readonly do?: string }>> = {
  "client_outdated": {
    "kind": "developer_fault"
  },
  "invalid_input": {
    "kind": "developer_fault"
  },
  "refused": {
    "kind": "show_message",
    "do": "Change what the message names (a field to send, a value to fix), then send the call again."
  }
};

/** The five, in order. */
export const FIVE_TOOLS = ["read","change","apply","promote","guide"] as const;
const FACADE_TOOL_NAMES: readonly string[] = ["app_read","apps_read","explain_read","file_read","plan_read","promote_plan_read","people_read","person_read","records_read","waiting_read","view_read","logs_read","errors_read","relay_runs_read","ai_calls_read","email_templates_read","email_preview_read","email_delivery_read","functions_read","secrets_read","keys_read","connections_read","approvals_read","request_read","alerts_read","overview_read","revenue_read","subscriptions_read","usage_read","inbox_read","refund_steps_read","test_mail_read","test_payments_read","site_status_read","site_files_read","site_history_read","site_errors_read","site_test_read","site_zip_read","domains_read","record_create","record_update","record_delete","record_publish","record_unpublish","view_record_add","view_record_edit","view_record_reorder","view_record_act","person_grant_credits","person_suspend","person_unsuspend","person_delete","person_cancel_subscription","test_member_add","circle_remove_member","circle_close","follow_end","inbox_reply","relay_pause","relay_resume","relay_call","relay_run_replay","test_payment_pay","test_payment_refund","ai_tool_test_run","email_template_send_test","sender_words_set","app_rename","development_reset","app_create","app_delete","app_switch","app_prove","integration_check","terms_accept","domain_add","domain_remove","domain_show_site","domain_hide_site","domain_check","site_draft","site_put_file","site_publish","site_rollback","site_unpublish","site_share_link","site_revoke_previews","site_test","site_rebuild","site_take_offline","server_key_create","server_key_revoke","server_key_replace_all","stripe_connect","ai_provider_key_connect","secret_set","plan_buy","alerts_set","approval_cancel","live_read_grant","inbox_reply_grant","app_file_apply","app_promote","site_promote","guide"];
/** The facade's tool names (the hosted connector's /mcp list). */
export function facadeToolNames(): readonly string[] {
  return FACADE_TOOL_NAMES;
}
/** Each table row's verb-first id (read_records), in table order. */
export const TABLE_ROW_NAMES: readonly string[] = ["read_app","read_apps","read_explain","read_file","read_plan","read_promote_plan","read_people","read_person","read_payments","read_records","read_waiting","read_view","read_logs","read_errors","read_relay_runs","read_ai_calls","read_email_templates","read_email_preview","read_email_delivery","read_functions","read_secrets","read_keys","read_connections","read_approvals","read_request","read_alerts","read_overview","read_revenue","read_subscriptions","read_usage","read_inbox","read_refund_steps","read_test_mail","read_test_payments","read_site_status","read_site_files","read_site_history","read_site_errors","read_site_test","read_site_zip","read_domains","read_person_activity","read_audience","create_record","update_record","delete_record","publish_record","unpublish_record","upload_file_record","add_view_record","edit_view_record","reorder_view_record","act_view_record","decide_waiting","grant_credits_person","suspend_person","unsuspend_person","delete_person","cancel_subscription_person","comp_subscription_person","sign_out_person","sign_out_device_person","export_person","clear_suppression_person","grant_access","revoke_access","settle_problem","add_test_member","remove_member_circle","close_circle","end_follow","reply_inbox","start_inbox","file_inbox","pause_relay","resume_relay","set_signing_secret_relay","call_relay","replay_relay_run","pay_test_payment","refund_test_payment","test_run_ai_tool","rotate_secret_ai_tool","send_test_email_template","set_sender_words","rename_app","reset_development","create_app","delete_app","switch_app","prove_app","customer_details_app","check_integration","accept_terms","add_domain","remove_domain","show_site_domain","hide_site_domain","check_domain","draft_site","put_file_site","publish_site","rollback_site","unpublish_site","share_link_site","revoke_previews_site","test_site","rebuild_site","take_offline_site","create_server_key","revoke_server_key","rotate_server_key","replace_all_server_key","connect_stripe","disconnect_stripe","repair_stripe","set_live_payments","attach_file_product","connect_ai_provider_key","set_secret","set_own_google_client_sign_in","change_live_collection","buy_plan","change_plan_account","cancel_plan_account","remove_branding_account","choose_active_apps_account","set_up_mfa_account","turn_off_mfa_account","sign_out_devices_account","allow_host","remove_host","set_alerts","cancel_approval","decide_approval","revoke_approval","retry_approval","grant_live_read","grant_inbox_reply","apply_app_file","promote_app","promote_site","guide"];
