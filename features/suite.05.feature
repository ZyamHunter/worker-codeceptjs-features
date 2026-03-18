Feature: DemoQA Feature Set 05

  Scenario: Case 1 - Open home and validate title
    Given I open "/"
    Then I should see title "demosite"
    Then I wait 1 second

  Scenario: Case 2 - Open elements page
    Given I open "/elements"
    Then I should see text "Elements"
    Then I wait 1 second

  Scenario: Case 3 - Open forms page
    Given I open "/forms"
    Then I should see text "Forms"
    Then I wait 1 second

  Scenario: Case 4 - Open alerts windows page
    Given I open "/alertsWindows"
    Then I should see text "Alerts, Frame & Windows"
    Then I wait 1 second

  Scenario: Case 5 - Open widgets page
    Given I open "/widgets"
    Then I should see text "Widgets"
    Then I wait 1 second

  Scenario: Case 6 - Open interactions page
    Given I open "/interaction"
    Then I should see text "Interactions"
    Then I wait 1 second

  Scenario: Case 7 - Open books page
    Given I open "/books"
    Then I should see text "Book Store"
    Then I wait 1 second

  Scenario: Case 8 - Open text box page
    Given I open "/text-box"
    Then I should see text "Text Box"
    Then I wait 1 second

  Scenario: Case 9 - Open radio button page
    Given I open "/radio-button"
    Then I should see text "Radio Button"
    Then I wait 1 second

  Scenario Outline: Case 10 - Outline with 7 examples
    Given I open "<path>"
    Then I should see text "<text>"
    Then I wait 1 second

    Examples:
      | path | text |
      | / | Widgets |
      | /elements | Elements |
      | /forms | Forms |
      | /widgets | Widgets |
      | /interaction | Interactions |
      | /books | Book Store |
      | /frames | Frames |
