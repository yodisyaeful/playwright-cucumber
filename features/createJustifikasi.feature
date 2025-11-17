Feature: Justifikasi Kebutuhan

  Scenario: Save as Draft Justifikasi Kebutuhan
    Given I am logged in
    When I click Buat Justifikasi button
    Then Title Form will be displayed
    When I input Judul Pengajuan
    Then Judul Pengajuan will be filled
    When I click Simpan Sebagai Draft button
    When I click Justifikasi Kebutuhan menu
    Then Confirmation Dialog Exit will be displayed 
    When I click keluar dan simpan draft button
    Then Justifikasi Kebutuhan list will be displayed

  Scenario: Cancel Justifikasi Kebutuhan
    Given I am logged in
    When I click data Justifikasi Kebutuhan
    Then Title Form will be displayed
    When I click Batalkan Pengajuan button
    Then Confirmation Dialog Batalkan will be displayed
    When I click Batalkan button
    Then Notification Success will be displayed
    When I click OKE button
    Then Justifikasi Kebutuhan list will be displayed