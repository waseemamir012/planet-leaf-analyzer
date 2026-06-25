import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling as FailureHandling

// Open Browser and navigate to localized web server
WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')

WebUI.comment('Verify we are on the Home page')
WebUI.verifyElementPresent(findTestObject('Object Repository/Home_Page/button_StartDiagnosis'), 5)

WebUI.comment('Navigate to Registration View')
// Clicks the Join button in the header nav
WebUI.click(findTestObject('Object Repository/Home_Page/button_Join'))

WebUI.comment('Filling User Registration Form with valid data')
long timestamp = System.currentTimeMillis()
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Username'), 'kat_user_' + timestamp)
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Email'), 'katalon_valid_' + timestamp + '@example.com')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Password'), 'SecurePass123!')

WebUI.comment('Submit registration and check outcomes')
WebUI.click(findTestObject('Object Repository/Signup_Page/button_CreateAccount'))

// Verify nav changes to show user is authenticated
WebUI.waitForElementPresent(findTestObject('Object Repository/Home_Page/button_Logout'), 5)
WebUI.verifyElementText(findTestObject('Object Repository/Home_Page/text_UsernameGreeting'), 'Hi, kat_user_' + timestamp, FailureHandling.STOP_ON_FAILURE)

WebUI.comment('Close browser session')
WebUI.closeBrowser()
