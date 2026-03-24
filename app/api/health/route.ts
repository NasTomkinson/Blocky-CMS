export async function GET () {
    return Response.json({
        status: 'ok',
        scope: ['api-routes', 'components']
    })
}
