import {test,expect} from '@playwright/test'
for(const width of [320,375,768,1024,1440,1920]){
  test('pitch at '+width,async({page})=>{
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
    await page.setViewportSize({width,height:width<768?812:900})
    await page.goto('/')
    await page.waitForSelector('h1')
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'test-results/'+width+'.jpg'})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    if(width<768){
      const button=page.getByRole('button',{name:'Toggle navigation'})
      await button.focus()
      await page.keyboard.press('Enter')
      await expect(page.locator('nav')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(button).toBeFocused()
    }
    for(const a of await page.locator('a[href^="#"]').all()){
      if(!await a.isVisible())await page.getByLabel('Toggle navigation').click()
      const href=await a.getAttribute('href')
      await a.click({timeout:3000})
      await expect(page.locator(href)).toBeInViewport()
      expect(new URL(page.url()).hash).toBe(href)
    }
    await expect(page).toHaveTitle(/YourGym/)
    await expect(page.locator('a:not([href^="#"])')).toHaveCount(0)
    const branches=page.locator('#branches article')
    await expect(branches).toHaveCount(2)
    for(const branch of await branches.all()){
      const buttons=branch.getByRole('button')
      await expect(buttons).toHaveCount(3)
      for(const [i,label] of ['Call','Directions','WhatsApp'].entries()){
        const url=page.url()
        await buttons.nth(i).click()
        await expect(page.getByRole('status')).toContainText(label)
        expect(page.url()).toBe(url)
        expect(page.context().pages()).toHaveLength(1)
      }
    }
    await page.evaluate(()=>Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()})))
    expect(errors).toEqual([])
  })
}
test('ticker pauses',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('/')
  await page.getByLabel('Pause ticker').click()
  await expect(page.locator('.ticker>div')).toHaveCSS('animation-play-state','paused')
})