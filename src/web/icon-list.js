// The curated toolbar-button icons offered by the launcher (Material icon
// names the host renders), and the icons the launcher itself uses. The build
// inlines each icon's SVG from @material-design-icons/svg, so the pages need
// no icon font and work offline.
//
// Every offered name must also exist in the hosts' toolbar icon font:
// Freeboard-SK bundles an older Material Icons font, which lacks newer names
// such as gas_meter, solar_power or thunderstorm, and draws a missing name as
// text. test/icon-list.test.mjs checks every name against the list of that
// font's names in test/fixtures/freeboard-material-icons.txt.
//
// `web` is left out: it is the main Companion Apps button's icon, and two
// identical buttons would be ambiguous on the toolbar.
//
// Each icon is [name, label] or [name, label, extra search words]. The picker
// searches the label, the name and the extra words.

export const BUTTON_ICON_GROUPS = [
  [
    'Navigation',
    [
      ['anchor', 'Anchor'],
      ['explore', 'Compass', 'heading bearing'],
      ['navigation', 'Navigation', 'arrow heading course'],
      ['near_me', 'Pointer', 'arrow course'],
      ['my_location', 'My location', 'position'],
      ['gps_fixed', 'GPS', 'position fix'],
      ['location_on', 'Location', 'pin marker'],
      ['place', 'Place', 'pin marker waypoint'],
      ['pin_drop', 'Pin drop', 'marker waypoint'],
      ['flag', 'Flag', 'waypoint destination'],
      ['tour', 'Tour', 'flag'],
      ['trip_origin', 'Origin', 'start circle'],
      ['map', 'Map', 'chart'],
      ['layers', 'Layers', 'chart overlay'],
      ['satellite', 'Satellite image', 'imagery'],
      ['satellite_alt', 'Satellite', 'gps ais'],
      ['radar', 'Radar'],
      ['route', 'Route'],
      ['alt_route', 'Alternate route'],
      ['directions', 'Directions', 'turn'],
      ['timeline', 'Track', 'timeline log'],
      ['north', 'North', 'arrow up'],
      ['north_east', 'North-east', 'arrow'],
      ['straighten', 'Ruler', 'measure distance'],
      ['compass_calibration', 'Calibration', 'compass'],
      ['travel_explore', 'Explore', 'globe search'],
      ['public', 'Globe', 'world earth'],
      ['terrain', 'Terrain', 'mountains land'],
      ['landscape', 'Landscape', 'mountains']
    ]
  ],
  [
    'Boating & outdoors',
    [
      ['sailing', 'Sailing', 'sailboat yacht'],
      ['directions_boat', 'Boat', 'ship ferry motor'],
      ['kayaking', 'Kayak', 'paddle'],
      ['rowing', 'Rowing', 'dinghy tender'],
      ['kitesurfing', 'Kitesurfing'],
      ['surfing', 'Surfing'],
      ['pool', 'Swimming', 'swim'],
      ['beach_access', 'Beach', 'umbrella'],
      ['phishing', 'Fishing', 'hook'],
      ['set_meal', 'Fish', 'meal catch'],
      ['houseboat', 'Houseboat'],
      ['hiking', 'Hiking'],
      ['directions_walk', 'Walk'],
      ['directions_bike', 'Bike', 'bicycle'],
      ['directions_car', 'Car'],
      ['local_shipping', 'Truck', 'delivery'],
      ['flight', 'Flight', 'plane aircraft'],
      ['local_parking', 'Parking'],
      ['pets', 'Pets', 'dog cat paw'],
      ['toys', 'Toys']
    ]
  ],
  [
    'Instruments & data',
    [
      ['speed', 'Speed', 'gauge log'],
      ['dashboard', 'Dashboard', 'instruments'],
      ['space_dashboard', 'Panels', 'dashboard layout'],
      ['dashboard_customize', 'Custom dashboard'],
      ['av_timer', 'Dial', 'gauge timer'],
      ['sensors', 'Sensors'],
      ['sensors_off', 'Sensors off'],
      ['tune', 'Controls', 'sliders settings'],
      ['equalizer', 'Levels', 'bars'],
      ['graphic_eq', 'Signal', 'audio sonar'],
      ['monitor_heart', 'Monitor', 'health'],
      ['insights', 'Insights', 'chart trend'],
      ['show_chart', 'Line chart', 'graph trend'],
      ['stacked_line_chart', 'Stacked chart', 'graph'],
      ['multiline_chart', 'Multi-line chart', 'graph'],
      ['bar_chart', 'Bar chart', 'graph'],
      ['area_chart', 'Area chart', 'graph'],
      ['query_stats', 'Statistics', 'graph search'],
      ['analytics', 'Analytics', 'graph'],
      ['data_usage', 'Usage', 'pie'],
      ['donut_large', 'Donut chart', 'pie'],
      ['height', 'Height', 'depth level'],
      ['vertical_align_bottom', 'Bottom', 'depth sounder'],
      ['swap_vert', 'Up and down', 'tide'],
      ['scale', 'Scale', 'weight'],
      ['timer', 'Timer', 'stopwatch race']
    ]
  ],
  [
    'Weather',
    [
      ['air', 'Wind'],
      ['cloud', 'Weather', 'cloud'],
      ['cloud_queue', 'Cloud', 'outline'],
      ['wb_cloudy', 'Cloudy'],
      ['filter_drama', 'Clouds', 'partly cloudy'],
      ['wb_sunny', 'Solar', 'sun sunny'],
      ['light_mode', 'Sun', 'day'],
      ['wb_twilight', 'Sunrise', 'sunset twilight'],
      ['nightlight', 'Moon', 'night'],
      ['nights_stay', 'Night', 'moon cloud'],
      ['dark_mode', 'Dark mode', 'night moon'],
      ['storm', 'Storm', 'hurricane cyclone'],
      ['umbrella', 'Rain', 'umbrella'],
      ['ac_unit', 'Cold', 'snow frost'],
      ['thermostat', 'Temperature', 'thermometer'],
      ['device_thermostat', 'Thermometer', 'temperature'],
      ['opacity', 'Humidity', 'drop dew'],
      ['waves', 'Waves', 'sea swell tide'],
      ['water', 'Sea', 'water waves']
    ]
  ],
  [
    'Power',
    [
      ['battery_charging_full', 'Battery', 'charging'],
      ['battery_full', 'Battery full'],
      ['battery_std', 'Battery level'],
      ['battery_alert', 'Battery alert', 'low'],
      ['battery_saver', 'Battery saver'],
      ['bolt', 'Power', 'electric'],
      ['flash_on', 'Flash', 'lightning electric'],
      ['offline_bolt', 'Bolt', 'electric'],
      ['power', 'Plug', 'shore power'],
      ['power_settings_new', 'Power switch', 'on off'],
      ['power_off', 'Power off', 'unplugged'],
      ['electrical_services', 'Electrical', 'wiring'],
      ['outlet', 'Outlet', 'socket'],
      ['ev_station', 'Charging station', 'shore power'],
      ['cable', 'Cable', 'wiring'],
      ['lightbulb', 'Light', 'lamp bulb'],
      ['light', 'Ceiling light', 'lamp'],
      ['highlight', 'Spotlight', 'search light'],
      ['flashlight_on', 'Flashlight', 'torch'],
      ['wb_incandescent', 'Bulb', 'lamp']
    ]
  ],
  [
    'Tanks & systems',
    [
      ['local_gas_station', 'Fuel', 'diesel petrol tank'],
      ['water_drop', 'Water', 'fresh tank'],
      ['local_drink', 'Drinking water', 'glass'],
      ['invert_colors', 'Liquid', 'tank level'],
      ['water_damage', 'Leak', 'bilge flood'],
      ['plumbing', 'Plumbing', 'pipe'],
      ['shower', 'Shower'],
      ['wc', 'Toilet', 'head black water'],
      ['delete', 'Waste', 'bin'],
      ['hvac', 'Air conditioning', 'hvac'],
      ['co2', 'CO2', 'gas'],
      ['local_fire_department', 'Fire'],
      ['fire_extinguisher', 'Fire extinguisher'],
      ['settings', 'Settings', 'gear'],
      ['miscellaneous_services', 'Gears', 'engine'],
      ['settings_suggest', 'Automation', 'gears'],
      ['build', 'Tools', 'wrench'],
      ['handyman', 'Handyman', 'tools'],
      ['home_repair_service', 'Toolbox'],
      ['hardware', 'Hardware', 'hammer'],
      ['construction', 'Construction', 'tools'],
      ['engineering', 'Engineering'],
      ['precision_manufacturing', 'Machinery', 'robot arm'],
      ['car_repair', 'Repair', 'engine maintenance'],
      ['autorenew', 'Cycle', 'pump renew'],
      ['sync', 'Sync'],
      ['history', 'History', 'log'],
      ['restart_alt', 'Restart']
    ]
  ],
  [
    'Safety & alerts',
    [
      ['support', 'Life ring', 'lifebuoy help'],
      ['warning', 'Warning', 'alarm'],
      ['error', 'Error', 'alarm'],
      ['report', 'Report', 'alarm stop'],
      ['report_problem', 'Problem', 'warning'],
      ['priority_high', 'Important', 'exclamation'],
      ['notifications', 'Notifications', 'bell'],
      ['notifications_active', 'Alarm bell', 'ringing'],
      ['notification_important', 'Alert', 'bell'],
      ['campaign', 'Announce', 'horn megaphone'],
      ['emergency', 'Emergency', 'mayday'],
      ['medical_services', 'Medical', 'first aid kit'],
      ['local_hospital', 'Hospital', 'cross'],
      ['health_and_safety', 'Safety'],
      ['healing', 'First aid', 'bandage'],
      ['security', 'Security', 'shield'],
      ['shield', 'Shield'],
      ['lock', 'Lock'],
      ['lock_open', 'Unlock'],
      ['key', 'Key'],
      ['visibility', 'Watch', 'eye lookout'],
      ['visibility_off', 'Hidden', 'eye']
    ]
  ],
  [
    'Camera & media',
    [
      ['videocam', 'Camera', 'video'],
      ['videocam_off', 'Camera off'],
      ['photo_camera', 'Photo camera'],
      ['linked_camera', 'Linked camera'],
      ['camera', 'Lens', 'aperture'],
      ['doorbell', 'Doorbell'],
      ['photo', 'Photo', 'picture image'],
      ['photo_library', 'Photo library', 'gallery'],
      ['movie', 'Movie', 'film'],
      ['theaters', 'Cinema', 'film'],
      ['tv', 'TV', 'television'],
      ['live_tv', 'Live TV'],
      ['connected_tv', 'Connected TV'],
      ['cast', 'Cast', 'screen'],
      ['music_note', 'Music'],
      ['library_music', 'Music library'],
      ['queue_music', 'Playlist'],
      ['radio', 'Radio', 'vhf'],
      ['headphones', 'Headphones'],
      ['speaker', 'Speaker'],
      ['volume_up', 'Volume', 'sound'],
      ['podcasts', 'Broadcast', 'podcast antenna']
    ]
  ],
  [
    'Network & devices',
    [
      ['wifi', 'Wi-Fi', 'wireless'],
      ['wifi_tethering', 'Hotspot', 'wireless'],
      ['router', 'Router'],
      ['lan', 'LAN', 'network'],
      ['settings_ethernet', 'Ethernet', 'network'],
      ['hub', 'Hub', 'network'],
      ['device_hub', 'Device hub', 'nmea network'],
      ['cell_tower', 'Cell tower', 'antenna'],
      ['signal_cellular_alt', 'Cellular', 'signal bars'],
      ['network_check', 'Network check'],
      ['bluetooth', 'Bluetooth'],
      ['usb', 'USB'],
      ['rss_feed', 'Feed', 'rss'],
      ['share', 'Share'],
      ['cloud_upload', 'Upload'],
      ['cloud_download', 'Download'],
      ['swap_horiz', 'Swap', 'transfer'],
      ['dns', 'Server', 'dns'],
      ['storage', 'Storage', 'database'],
      ['memory', 'Chip', 'memory processor'],
      ['developer_board', 'Board', 'computer'],
      ['computer', 'Computer', 'pc'],
      ['laptop', 'Laptop'],
      ['tablet', 'Tablet'],
      ['smartphone', 'Phone', 'mobile'],
      ['watch', 'Smartwatch', 'watch'],
      ['call', 'Call', 'telephone'],
      ['chat', 'Chat', 'message'],
      ['forum', 'Forum', 'chat'],
      ['mail', 'Mail', 'email'],
      ['sms', 'SMS', 'text message'],
      ['terminal', 'Terminal', 'console'],
      ['code', 'Code'],
      ['bug_report', 'Bug', 'debug']
    ]
  ],
  [
    'Living aboard',
    [
      ['home', 'Home', 'house'],
      ['cottage', 'Cottage', 'house'],
      ['cabin', 'Cabin'],
      ['restaurant', 'Restaurant', 'food galley'],
      ['kitchen', 'Fridge', 'kitchen galley refrigerator'],
      ['local_cafe', 'Coffee', 'cafe'],
      ['fastfood', 'Fast food'],
      ['local_bar', 'Bar', 'drink cocktail'],
      ['bed', 'Bed', 'berth sleep'],
      ['weekend', 'Sofa', 'saloon couch'],
      ['person', 'Person'],
      ['group', 'Crew', 'people'],
      ['face', 'Face']
    ]
  ],
  [
    'General',
    [
      ['apps', 'Apps'],
      ['grid_view', 'Grid'],
      ['widgets', 'Widgets'],
      ['view_quilt', 'Layout'],
      ['extension', 'Extension', 'plugin puzzle'],
      ['article', 'Article', 'document'],
      ['description', 'Document', 'file'],
      ['list', 'List'],
      ['checklist', 'Checklist'],
      ['assignment', 'Clipboard', 'task'],
      ['note', 'Note'],
      ['sticky_note_2', 'Sticky note'],
      ['edit_note', 'Edit note', 'logbook'],
      ['menu_book', 'Book', 'manual'],
      ['library_books', 'Library', 'books'],
      ['folder', 'Folder'],
      ['event', 'Event', 'calendar'],
      ['today', 'Calendar', 'date'],
      ['date_range', 'Dates', 'calendar'],
      ['schedule', 'Clock', 'time'],
      ['alarm', 'Alarm clock', 'time'],
      ['star', 'Star', 'favourite'],
      ['favorite', 'Heart', 'favourite'],
      ['bookmark', 'Bookmark'],
      ['label', 'Label', 'tag'],
      ['local_offer', 'Tag', 'label'],
      ['info', 'Info'],
      ['help', 'Help', 'question'],
      ['science', 'Science', 'lab'],
      ['calculate', 'Calculator'],
      ['functions', 'Functions', 'sigma math'],
      ['store', 'Store', 'shop'],
      ['shopping_cart', 'Cart', 'shopping'],
      ['attach_money', 'Money', 'dollar cost'],
      ['receipt_long', 'Receipt'],
      ['inventory_2', 'Inventory', 'stores box'],
      ['category', 'Category', 'shapes']
    ]
  ]
]

/** Every offered icon, [name, label, extra search words?], in picker order. */
export const BUTTON_ICONS = BUTTON_ICON_GROUPS.flatMap(([, icons]) => icons)

// Icons no longer offered in the picker. Still bundled and named, so an entry
// saved with one keeps drawing it. `web` became the main button's icon.
export const RETIRED_ICONS = [['web', 'Web page']]

export const UI_ICONS = [
  'info',
  'add',
  'arrow_back',
  'arrow_drop_down',
  'block',
  'chevron_left',
  'chevron_right',
  'close',
  'search',
  'settings',
  'web_asset',
  'web_asset_off'
]
