import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')

WebUI.click(findTestObject('Object Repository/Home_Page/button_Join'))

WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Username'), 'test')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Email'), 'invalid-email-syntax')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Password'), '')

WebUI.click(findTestObject('Object Repository/Signup_Page/button_CreateAccount'))
WebUI.verifyElementPresent(findTestObject('Object Repository/Signup_Page/button_CreateAccount'), 5)
WebUI.closeBrowser()
