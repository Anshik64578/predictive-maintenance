useEffect(() => {
  fetch("/api/sensors/latest")
    .then(res => res.json())
    .then(setData);

  fetch("/api/alerts")
    .then(res => res.json())
    .then(setAlerts);
}, []);
