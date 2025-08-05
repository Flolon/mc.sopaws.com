<?php

// ini_set('display_errors', 1);
// ini_set('display_startup_errors', 1);
// error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("content-type: application/json");

require 'MCPing.php';

$hostname = $_GET['ip'];
$records = dns_get_record('_minecraft._tcp.' . $hostname, DNS_SRV);

if ($records) {
  $srvRecord = $records[0];
  $port = $srvRecord['port'];
  $target = $srvRecord['target'];
}

$status = new MCPing();
echo json_encode($status->GetStatus( $target ?? $_GET['ip'], $port ?? $_GET['port'] )->Response());

?>
